class PowerUpGameObject extends GameObject{
    constructor(){
        super("PowerUpGameObject", ["PowerUp"], "inactive")
        this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.square})

        this.addComponent(new PowerUpController())

        let collider = new Collider()
        collider.isTrigger = true
        this.addComponent(collider)
    }

    reset() {
        this.getComponent(PowerUpController).reset()
    }
}
