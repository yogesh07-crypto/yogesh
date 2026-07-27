let colors = ["red","greem","blue","pink"]
let textcolors =["white","black","pink","orange"]
let i=0
setInterval(() => {
    document.body.style.backgroundColor = colors[i]
    document.body.style.color = textcolors[i]
    i++
    if(i == colors.length){
        i=0
    }
    
}, 4);