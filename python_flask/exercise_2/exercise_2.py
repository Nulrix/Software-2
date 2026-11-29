import json
import os

from flask import Flask, jsonify

app = Flask(__name__)
dictionary_path = os.path.join(os.path.dirname(__file__), 'dictionary.json')


def load_dictionary():
    with open(dictionary_path, encoding='utf-8') as file:
        return json.load(file)


@app.route('/translate/<word>')
def translate(word):
    dictionary = load_dictionary()
    english = word.strip().lower()

    if english not in dictionary:
        return jsonify({'error': 'Word not found'}), 404

    return jsonify({'English': english, 'Finnish': dictionary[english]})


@app.route('/words')
def words():
    dictionary = load_dictionary()
    return jsonify(sorted(dictionary.keys()))


if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)
