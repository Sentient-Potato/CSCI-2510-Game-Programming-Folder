class BossHealthBarGameObject extends GameObject {
    constructor() {
        super("BossHealthBar", [], "UI")

        this.addComponent(new Polygon(), {fillStyle: "red", points: Assets.rectangle})
        this.transform.scale = new Vector2(1.05, 0.4)

        this.addComponent(new BossHealthBarController())
        
        this.transform.useLetterBoxing = false
    }
}
/*
        this.direction = 1
        this.speed = 200
        this.targetTag = "Enemy"
        this.damage = 1

        this.active = false
*/