function colorfullBorder(){ const body=document.querySelector('body');
    const btn=document.querySelector('.container');
    
     console.log(btn)
    btn.addEventListener('mouseover',()=>{
       
      // btn.style.borderImage='linear-gradient(to right , magenta,cyan ) 1 ';  
    
        
         btn.style.transition="  all 20s ease-in-out ";
            // btn.style.borderRadius='50%'
            // btn.style.borderTopColor="red" ;
            // btn.style.borderRightColor="green" ; 
            // btn.style.borderBottomColor="blue" ; 
            // btn.style.borderLeftColor="yellow";
            btn.style.transform="rotate(3600deg) ";
            // setInterval(()=>{
            // btn.style.transition=" all 4s ease-in-out ";
            // btn.style.borderRadius='50%'
            // btn.style.borderTopColor="red" ;
            // btn.style.borderRightColor="green" ; 
            // btn.style.borderBottomColor="blue" ; 
            // btn.style.borderLeftColor="yellow";
            // btn.style.transform='rotate(360deg)';},4000)
    })
          
         
         
         
        
    //  setInterval(()=>{ width: 50vw;height: 50vh;border:40px solid red;border-radius: 40px;btn.style.transition=" all 13s ease ";
      
    }
    
     
    
       
     
    //colorfullBorder()
    
    function calculator() {
      const btnIcon = [
        "Del",
        "%",
        "cut",
        "/",
        7,
        8,
        9,
        "*",
        4,
        5,
        6,
        "-",
        1,
        2,
        3,
        "+",
        "00",
        0,
        ".",
        "=",
      ];
      const body = document.querySelector("body");
      const container = document.querySelector(".container");
    //   container.innerHTML += `<input type='text' value='     '/>`;
      btnIcon.map(
        (i, index) =>
          (container.innerHTML += `<button class='button ${i}  _${index}'>${i}</button>`)
      );
      let input = document.querySelector("input");
     
       
      let iv;
      container.addEventListener("click", (e) => {
        if (
          e.target.innerText != "Del" &&
          e.target.innerText !== "cut" &&
          e.target.innerText != "=" &&
          e.target.getAttribute("class") != "container"
        ) {
          input.value += e.target.innerText;
          iv =`${input.value}`;
          e.target.style.color='blue'
        } //console.log(eval(input.value));
        if (e.target.innerText == "=") {
          iv = eval(input.value);
          input.value=`   ${iv}`;
           
          input.style.color='green';
          // input.style.fontSize='10vw'
        } 
        if(e.target.innerText=="Del"){input.value="";console.log("del")}
      });
      
      
    
      //body.addEventListener('click',(e)=>{console.log(e.target.innerHTML)})
      //   container.innerHTML=`<div class='main'>${btnIcon.map((_,i)=>`<button>${btnIcon[i]}</button>`)}</div> `//?
    };
    
    calculator() 