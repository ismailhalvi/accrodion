let btns = document.querySelectorAll('.accrodion .btn');
let bodys = document.querySelectorAll('.accrodion .acc-body');

btns.forEach((btn) => {
    btn.addEventListener("click" , function(e) {


        let targetBody = document.querySelector(e.currentTarget.dataset.acc);


        let isActive = targetBody.classList.contains("active"); 

        btns.forEach((btn) => {
            btn.classList.remove("active");
        });

        bodys.forEach((body) =>{
            body.classList.remove("active");
        });

        if(!isActive){
            e.currentTarget.classList.add("active")
            targetBody.classList.add("active");
        };

    });
});