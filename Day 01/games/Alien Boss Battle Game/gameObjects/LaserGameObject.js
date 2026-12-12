class LaserGameObject extends GameObject{
    constructor(){
        super("Laser", ["Laser"], "inactive")
        // In "inactive" by default, moves to "laser" when called

        let laserController = new LaserController()

        this.addComponent(laserController)
        this.addComponent(new Polygon(), {points:Assets.laser})

        let collider = new Collider()
        collider.isTrigger = true
        this.addComponent(collider)

        this.addComponent(new RigidBody())
    }

    reset() {
        this.getComponent(LaserController).reset()
    }
}