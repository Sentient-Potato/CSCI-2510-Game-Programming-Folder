class LaserGameObject extends GameObject{
    constructor(){
        super("Laser", ["Laser"], "lasers")
        let laserController = new LaserController()

        this.addComponent(laserController)
        this.addComponent(new Polygon(), {points:Assets.laser})

        this.transform.scale = new Vector2(0.25, 0.5)

        let collider = new Collider()
        collider.isTrigger = true
        this.addComponent(collider)

        this.addComponent(new RigidBody())
    }

    reset() {
        this.getComponent(LaserController).reset()
    }
}