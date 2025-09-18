document.addEventListener('DOMContentLoaded', ()=>{
    const input = document.querySelector('.qrinput');
    const button = document.querySelector('.qrbutton');
    const qrcode = document.querySelector('.qrcode');
    const container = document.querySelector('.qrcontainer');

    function createQrCode(){
        if(input.value.trim() !== ''){
            qrcode.innerHTML= ``;
            const code = new QRCode(qrcode, {
                text: input.value,
                width: 200,
                height: 200, 
                colorDark: "#000000",   
                colorLight: "#ffffff",  
                correctLevel: QRCode.CorrectLevel.H 
            });
            input.value = '';
            qrcode.style.padding ='2em 0';
            qrcode.style.borderRadius ='5px';
            container.style.marginTop = '4em';
            qrcode.addEventListener('mouseover', ()=>qrcode.style.transform='scale(1.05)');
            qrcode.addEventListener('mouseout', ()=>qrcode.style.transform='scale(1)');
        }else{
            container.style.marginTop = '7em';
            qrcode.innerHTML= ``;
            qrcode.style.padding ='0';
        }
    }


     button.addEventListener('click', createQrCode);
});
