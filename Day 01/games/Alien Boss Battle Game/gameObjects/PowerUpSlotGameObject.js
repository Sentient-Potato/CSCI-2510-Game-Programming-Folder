class PowerUpSlotGameObject extends RectGameObject {
    constructor() {
        super("PowerUpSlotGameObject", [], "UI")
        this.addComponent(new Polygon(), {fillStyle: "#696969", points:Assets.square, alpha: 0.5})
        //this.transform.scale = new Vector2(0.65, 0.65)

        this.addComponent(new PowerUpSlotController())
        this.transform.useLetterBoxing = true
    }
}