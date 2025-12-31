
document.addEventListener('DOMContentLoaded', () => {


    const inputs = document.querySelectorAll('.input');
    inputs.forEach(input=>{
        const checkboxes = input.querySelectorAll('.checkbox');
        const inputField = input.querySelectorAll('input')[0];
        let isClicked = false;
        let phase = 0;
        checkboxes.forEach(checkbox => {

            checkbox.addEventListener('click', () => {
                console.log(phase)
                if(phase<2){
                    checkbox.classList.toggle('clicked');
                }
                isClicked = !isClicked;
                if(isClicked){
                    phase++;
                }

                input.addEventListener('mouseover',()=>{
                    checkboxes.forEach(checkbox => {
                        if(phase===1){
                            checkbox.classList.toggle('clicked');
                            checkbox.classList.remove('inputOut');
                            checkbox.classList.add('mouseOut1')
                        }
                        if(!isClicked&&phase>=2 || (isClicked && !inputField.checked && phase===1)){
                            checkbox.classList.remove('mouseOut');
                            checkbox.classList.add('inputOut','mouseOut1');
                        }
                    })
                })

                input.addEventListener('mouseout', () => {
                    checkboxes.forEach(checkbox => {
                        if(phase===1){
                            checkbox.classList.toggle('clicked');
                            checkbox.classList.add('inputOut');
                            checkbox.classList.remove('mouseOut1')
                        }
                        if(!isClicked&&phase>=2 || (isClicked && !inputField.checked && phase===1)){
                            checkbox.classList.add('mouseOut');
                            checkbox.classList.remove('inputOut', 'mouseOut1');
                        }
                    })
                })
                checkbox.addEventListener('mouseenter',()=>{
                    if(isClicked && phase===1){
                        checkbox.classList.remove('mouseOut');
                        checkbox.classList.add('clicked');
                    }
                })
                checkbox.addEventListener('mouseleave',()=>{
                    if(isClicked && phase===1){
                        checkbox.classList.remove('clicked');
                        checkbox.classList.add('mouseOut');
                    }
                })
                input.addEventListener('click',()=>{

                    if(isClicked&&phase===2){
                        checkboxes.forEach(checkbox=>{
                            checkbox.classList.remove('clicked');
                            checkbox.classList.remove('inputOut');
                            checkbox.classList.remove('mouseOut');
                        })
                    }
                    if(!isClicked&&phase>=2){
                        checkboxes.forEach(checkbox=>{
                            checkbox.classList.toggle('clicked');
                            checkbox.classList.remove('inputOut');
                            checkbox.classList.toggle('mouseOut');
                        })
                    }
                })
            })
        });
    })


})



