class EnemyLaserGameObject extends GameObject{
    constructor(){
        super("EnemyLaser", [], "lasers")
        this.addComponent(new EnemyLaserController())
        this.addComponent(new Polygon(), {fillStyle: "Red", points:Assets.laser})
        this.transform.scale = new Vector2(0.15, 0.75)
        //this.addComponent(new Collider())
    }
}


