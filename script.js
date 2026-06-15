let saldo = parseFloat(localStorage.getItem('saldo')) || 10000;
let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];

if (!localStorage.getItem('saldo')) {
    localStorage.setItem('saldo', saldo);
}

const saldoTexto = document.getElementById('saldoTexto');
if (saldoTexto) {
    saldoTexto.innerText = `$${saldo.toLocaleString('es-CL')}`;
}

const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const usuario = document.getElementById('nombre').value;
        const contrasena = document.getElementById('password').value;

        if (usuario === 'admin' && contrasena === '1234') {
            localStorage.setItem('sesionActiva', 'true'); // <-- ESTA LÍNEA ES NUEVA
            window.location.href = 'menu.html';
        } else {
            alert('Usuario o contraseña incorrectos');
        }
    });
}

const formDeposito = document.getElementById('formDeposito');
if (formDeposito) {
    formDeposito.addEventListener('submit', (e) => {
        e.preventDefault();
        const monto = parseFloat(document.getElementById('montoDeposito').value);

        if (monto > 0) {
            saldo += monto;
            localStorage.setItem('saldo', saldo);
            registrarMovimiento('Depósito', monto);
            alert(`¡Depósito exitoso de $${monto.toLocaleString('es-CL')}!`);
            window.location.href = 'menu.html';
        } else {
            alert('Por favor, ingresa un monto válido.');
        }
    });
}

const formEnvio = document.getElementById('formEnvio');
if (formEnvio) {
    formEnvio.addEventListener('submit', (e) => {
        e.preventDefault();
        const monto = parseFloat(document.getElementById('montoEnvio').value);

        if (monto > 0 && monto <= saldo) {
            saldo -= monto;
            localStorage.setItem('saldo', saldo);
            registrarMovimiento('Envío', monto);
            alert(`¡Envío exitoso de $${monto.toLocaleString('es-CL')}!`);
            window.location.href = 'menu.html';
        } else if (monto > saldo) {
            alert('Saldo insuficiente para realizar esta transacción.');
        } else {
            alert('Por favor, ingresa un monto válido.');
        }
    });
}

const lista = document.getElementById('listaMovimientos');
if (lista) {
    if (movimientos.length === 0) {
        lista.innerHTML = '<li>Aún no tienes movimientos registrados.</li>';
    } else {
        lista.innerHTML = '';
        movimientos.forEach(mov => {
            const li = document.createElement('li');
            const esDeposito = mov.tipo === 'Depósito';
            li.className = esDeposito ? 'movimiento-positivo' : 'movimiento-negativo';
            li.innerText = `${esDeposito ? '➕' : '➖'} ${mov.fecha} - ${mov.tipo}: $${mov.monto.toLocaleString('es-CL')}`;
            lista.appendChild(li);
        });
    }
}

function registrarMovimiento(tipo, monto) {
    const nuevoMovimiento = {
        tipo: tipo,
        monto: monto,
        fecha: new Date().toLocaleDateString()
    };
    movimientos.unshift(nuevoMovimiento);
    localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

function cerrarSesion() {
    localStorage.removeItem('sesionActiva');
    window.location.href = 'login.html';
}

if (window.location.pathname.includes('menu.html') || 
    window.location.pathname.includes('deposit.html') || 
    window.location.pathname.includes('sendmoney.html') || 
    window.location.pathname.includes('transactions.html')) {
    
    if (localStorage.getItem('sesionActiva') !== 'true') {
        window.location.href = 'login.html';
    }
}
