from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def pagina_principal():
    return render_template('pagina_principal.html')

@app.route('/lugares')
def lugares():
    return render_template('lugares.html')

@app.route('/ubicaciones')
def ubicaciones():
    return render_template('ubicaciones.html')

@app.route('/horarios')
def horarios():
    return render_template('horarios.html')

@app.route('/servicios')
def servicios():
    return render_template('servicios.html')

@app.route('/hospedaje')
def hospedaje():
    return render_template('hospedaje.html')

@app.route('/resenas')
def resenas():
    return render_template('resenas.html')

@app.route('/informacion')
def informacion():
    return render_template('informacion.html')

if __name__ == '__main__':
    app.run(debug=True)