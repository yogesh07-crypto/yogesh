let time = 10;
let timer;

function start(){
    timer = setInterval(() => {
        if(time>0){
            time--;
            document.getElementById("count").innerHTML = time;
            document.body.style.backgroundColor = "lightblue";
        }
    },1000);
}

function stop(){
    clearInterval(timer);
    document.body.style.backgroundColor = "red";
}

function reset(){
    clearInterval(timer);
    time = 10;
    document.getElementById("count").innerHTML = time;
    document.body.style.backgroundColor = "lightgreen";
}