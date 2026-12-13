class BossHealthBarGameObject extends RectGameObject {
    constructor() {
        super("BossHealthBar", ["BossHealthBar"], "UI")

        this.addComponent(new Polygon(), {fillStyle: "red", points: Assets.square})
        //this.transform.scale = new Vector2(1.05, 0.4)

        this.addComponent(new BossHealthBarController())
        
        this.transform.useLetterBoxing = true
    }
}