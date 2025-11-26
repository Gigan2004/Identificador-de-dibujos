function preload(){
    classifier = ml5.imageClassifier("DoodleNet")
}
function draw(){
    strokeWeight(6);
    stroke(0);
    if (mouseIsPressed){
        line(pmouseX, pmouseY, mouseX, mouseY);
    }
}
function setup(){
    canvas = createCanvas(280, 280);
    canvas.center();
    canvas.mouseReleased(classifierCanvas);
}
function classifierCanvas(){
    classifier.classify(canvas, gotResult);

}
function gotResult(error, results){
    if (error){
        console.error(error);
    }
    else {
        console.log(results);
        document.getElementById("label").innerHTML = "Objeto:" + results[0].label;
        document.getElementById("label2").innerHTML = "Confianza:" + results[0].confidence;
    }
};
