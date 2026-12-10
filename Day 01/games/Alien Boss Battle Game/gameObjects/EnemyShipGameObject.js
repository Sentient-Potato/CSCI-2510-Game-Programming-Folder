class EnemyShipGameObject extends GameObject {
    constructor() {
        super("Enemy", ["Enemy"], "ships")

        let enemyController = new EnemyController()

        this.addComponent(new Polygon(), {fillStyle: "darkRed", points:Assets.enemyShip})
        this.addComponent(enemyController)

        //this.addComponent(new EnemyLaserController())

        this.addComponent(new Health(), {health: 3})
        this.addComponent(new Collider())
    }

    reset() {
        this.getComponent(EnemyController).reset()
    }
}