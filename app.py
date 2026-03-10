from flask import Flask, render_template

app = Flask(__name__)

@app.route('/LOGIN')
def index():
    return render_template('INDEX.html')

@app.route('/MENU')
def tela2():
    return render_template('tela2.html')

@app.route('/consulta')
def consulta():
    return render_template('consulta.html')

@app.route('/novoitem')
def novoitem():
    return render_template('novoitem.html')

@app.route('/movimentacao')
def movimentacao():
    return render_template('movimentacao.html')

if __name__ == '__main__':
    app.run(debug=True)