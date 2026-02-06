document.addEventListener('DOMContentLoaded', () => {
    const fechaInput = document.getElementById('fecha');
    const container = document.getElementById('horarios-container');
    const btnConfirmar = document.getElementById('btn-confirmar');
    const fileInput = document.getElementById('archivo');
    const fileText = document.getElementById('file-text');
    const modal = document.getElementById('modal-cargando');
    const urgenteSwitch = document.getElementById('urgente');

    let horaSeleccionada = null;
    let archivoCargado = false;

    // Configurar fecha mínima
    fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);

    function validarFormulario() {
        const esUrgente = urgenteSwitch.checked;
        
        if (fechaInput.value && horaSeleccionada && archivoCargado) {
            btnConfirmar.disabled = false;
            document.getElementById('error-msg').style.visibility = 'hidden';
            
            if (esUrgente) {
                btnConfirmar.style.background = "#ff4444";
                btnConfirmar.style.color = "white";
                btnConfirmar.innerText = "🚀 RESERVAR TURNO URGENTE";
                btnConfirmar.style.boxShadow = "0 0 20px rgba(255, 68, 68, 0.5)";
            } else {
                btnConfirmar.style.background = "var(--primary)";
                btnConfirmar.style.color = "black";
                btnConfirmar.innerText = "RESERVAR EN WHATSAPP";
                btnConfirmar.style.boxShadow = "none";
            }
        } else {
            btnConfirmar.disabled = true;
            document.getElementById('error-msg').style.visibility = 'visible';
        }
    }

    function generarHorarios() {
        container.innerHTML = '';
        horaSeleccionada = null;
        validarFormulario();
        for (let h = 9; h <= 17; h++) {
            ["00", "30"].forEach(min => {
                const tiempo = `${h.toString().padStart(2, '0')}:${min}`;
                const btn = document.createElement('button');
                btn.className = 'hora-btn';
                btn.innerText = tiempo;
                btn.onclick = () => {
                    document.querySelectorAll('.hora-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    horaSeleccionada = tiempo;
                    validarFormulario();
                };
                container.appendChild(btn);
            });
        }
    }

    // Escuchadores de eventos
    urgenteSwitch.addEventListener('change', validarFormulario);
    fechaInput.addEventListener('change', generarHorarios);
    
    fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        const pContainer = document.getElementById('p-container');
        const pBar = document.getElementById('p-bar');
        
        // Mostrar barra y resetear
        pContainer.style.display = 'block';
        pBar.style.width = '0%';
        fileText.innerText = "Subiendo...";

        // Simulación de carga fluida
        let progreso = 0;
        const intervalo = setInterval(() => {
            progreso += Math.random() * 30; // Sube aleatoriamente
            if (progreso > 100) {
                progreso = 100;
                clearInterval(intervalo);
                archivoCargado = true;
                fileText.innerText = "✅ " + e.target.files[0].name;
                validarFormulario();
            }
            pBar.style.width = progreso + "%";
        }, 200);
    }
});

    btnConfirmar.addEventListener('click', () => {
        modal.style.display = 'flex';
        
        setTimeout(() => {
            document.getElementById('modal-titulo').innerText = "¡Listo!";
            document.getElementById('spinner').style.borderLeftColor = "#2ecc71";

            setTimeout(() => {
                const num = "58412000000"; // Reemplaza con tu número real
                const serv = document.getElementById('servicio').value;
                const escala = document.getElementById('escala').value || "N/A";
                const msg = `*RG ESCALASER*%0A*Servicio:* ${serv}%0A*Fecha:* ${fechaInput.value}%0A*Hora:* ${horaSeleccionada}%0A*Escala:* ${escala}%0A*Urgente:* ${urgenteSwitch.checked ? 'SÍ' : 'NO'}`;
                
                window.open(`https://wa.me/${num}?text=${msg}`, '_blank');
                modal.style.display = 'none';
                // Resetear modal para proxima vez
                document.getElementById('modal-titulo').innerText = "Procesando...";
                document.getElementById('spinner').style.borderLeftColor = "var(--primary)";
            }, 1200);
        }, 2000);
    });
});