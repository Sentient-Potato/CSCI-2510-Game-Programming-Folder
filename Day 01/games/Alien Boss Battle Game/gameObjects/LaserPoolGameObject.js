class LaserPoolGameObject extends GameObject{
    constructor(){
        super("LaserPoolGameObject", ["LaserPool"], "UI")

        this.addComponent(new LaserPoolController())
    }
}
