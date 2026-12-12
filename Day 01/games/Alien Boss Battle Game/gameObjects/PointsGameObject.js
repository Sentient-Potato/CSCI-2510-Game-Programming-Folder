class PointsGameObject extends RectGameObject{
    constructor(){
        super("PointsGameObject", ["Points"], "UI")
        this.addComponent(new TextLabel(), {font: "28px sans serif", fillStyle: "white", text: "0 points", textAlign: "center"})
        this.addComponent(new PointsController())

        this.transform.useLetterBoxing = true
    }
}