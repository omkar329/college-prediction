from flask import Flask, request, jsonify
from flask_cors import CORS
import csv
import os

app = Flask(__name__)
CORS(app)

# Load data
data = []
with open('../kaggle_pivot_min_descending.csv', 'r') as f:
    reader = csv.DictReader(f)
    for row in reader:
        if row['score_type'] == 'MHT-CET':
            data.append({
                'college': row['college_name'],
                'category': row['seat_type'],
                'branch': row['branch'],
                'cutoff': float(row['min'])
            })

@app.route('/predict', methods=['POST'])
def predict():
    req_data = request.json
    percentile = req_data['percentile']
    category = req_data['category']
    gender = req_data['gender']
    branch = req_data.get('branch')
    home_university = req_data.get('home_university')

    # Map category and gender to seat_type
    seat_type = map_to_seat_type(category, gender)

    # Filter data
    filtered = [d for d in data if d['category'] == seat_type]
    if branch:
        filtered = [d for d in filtered if d['branch'] == branch]
    if home_university:
        filtered = [d for d in filtered if home_university.lower() in d['college'].lower()]

    predictions = []
    for res in filtered:
        cutoff = res['cutoff']
        if percentile >= cutoff:
            if percentile > cutoff + 3:
                chance = 'Safe'
            elif percentile >= cutoff:
                chance = 'Moderate'
            else:
                chance = 'Dream'
            predictions.append({
                'college': res['college'],
                'branch': res['branch'],
                'cutoff': cutoff,
                'chance': chance
            })

    # Sort by cutoff descending
    predictions.sort(key=lambda x: x['cutoff'], reverse=True)

    return jsonify(predictions[:20])  # Top 20

def map_to_seat_type(category, gender):
    gender_prefix = 'L' if gender == 'Female' else 'G'
    
    if category == 'OPEN':
        return f'{gender_prefix}OPENS'
    elif category == 'OBC':
        return f'{gender_prefix}OBCS'
    elif category == 'SC':
        return f'{gender_prefix}SCS'
    elif category == 'ST':
        return f'{gender_prefix}STS'
    elif category == 'TFWS':
        return 'TFWS'
    else:
        return category  # Default

if __name__ == '__main__':
    app.run(debug=True)