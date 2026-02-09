from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    multiplication_table = []
    for i in range(2, 10):
        row = []
        for j in range(1, 10):
            row.append(f"{i} x {j} = {i * j}")
        multiplication_table.append(row)
    return render_template('index.html', table=multiplication_table)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)