class PlayerIconHeartGameObject extends RectGameObject {
    constructor() {
        super("PlayerIconHeartGameObject", [], "UI")
        this.addComponent(new Polygon(), {fillStyle: "#b00c38", points:Assets.heart, alpha: 0.7})

        this.transform.useLetterBoxing = true
    }
}