class PowerUpSpawnerGameObject extends GameObject{
    constructor(){
        super("PowerUpSpawnerGameObject", ["PowerUpSpawner"], "UI")
        
        this.addComponent(new PowerUpSpawner())
    }
}
