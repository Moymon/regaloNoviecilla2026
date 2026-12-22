document.getElementById('btn-gif').addEventListener('click', () => {
    Swal.fire({
    title: "¿Quieres pasar el siguiente año conmigo?",
    showCancelButton: true,
    confirmButtonText: "Chi",
    cancelButtonText: "Ño",
    width: 600,
    padding: "3em",
    color: "#716add",
    background: "#fff url(/images/trees.png)",
    backdrop: `
        rgba(0,0,123,0.4)
        url("/images/nyan-cat.gif")
        left top
        no-repeat
    `,
    AllowOutsideClick: false
    }).then((result) => {
        if(result.isConfirmed){
            Swal.fire({
                title:"Has elegido sabiamente",
                text:"No te libraras tan facil de mi noviecilla",
                icon: "success",
                AllowOutsideClick: false,
            });
        }else{
            Swal.fire({
                title:"Piensalo bien!!!!!!!!!!",
                text: "Tienes unos segundos para pensarlo",
                icon: "success",
                AllowOutsideClick: false,
            }).then((result) => {
                document.getElementById("btn-gif").click();
            });
        }
    });
});