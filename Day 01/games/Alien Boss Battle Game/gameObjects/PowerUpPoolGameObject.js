class PowerUpPoolGameObject extends GameObject{
    constructor(){
        super("PowerUpPoolGameObject", ["PowerUpPool"], "UI")

        this.addComponent(new PowerUpPoolController())
    }
}
