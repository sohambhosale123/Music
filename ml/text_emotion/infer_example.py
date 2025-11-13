import requests

BASE = 'http://localhost:8000'

def main():
    text = 'Feeling calm and focused today, ready to study.'
    r = requests.post(f'{BASE}/classify', json={ 'text': text })
    print('Status:', r.status_code)
    print(r.json())

if __name__ == '__main__':
    main()




