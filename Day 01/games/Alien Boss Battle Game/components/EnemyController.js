class EnemyController extends Component{
    pool
    xDirection = -1

    // Default vaules here
    speed = 800
    shipCollisionDamage = 5

    // yRandomTimer = 0
    // yRandomInterval = Math.random() * 3 + 0.5
    // ySpeed = Math.random() * 160 + 20
    // yDirection = Math.random() < 0.5 ? 1 : -1
    
    // Laser attributes
    enemyLaserSpeed = 350
    enemyLaserDamage = 1

    // sort of a debug statement to stop enemies from firing lasers
    stopLasers = false

    start() {
        // Fire laser settings (I've lost the sauce and don't know if this should be inside or outside the function)
        this.timeSinceLastLaser = 0
        this.laserBuffer = 0.5
        this.enemyLaserPool = GameObject.findGameObjectsWithTag("LaserPool")[0].getComponent(LaserPoolController)

        this.active = false

        const behaviorTree = new BehaviorTree

        behaviorTree.root = new BTParallel([new BTMinionMove(), new BTMinionLaser(), new BTMinionDeath()])

        this.gameObject.addComponent(behaviorTree)

    }

    update(){
        if (!this.active) {
            return
        }

        this.timeSinceLastLaser += Time.deltaTime
        
        if(this.transform.position.x < 0 || this.transform.position.y < 0 || this.transform.position.y > Globals.maxYcoordinate - 60){
            this.pool.release(this.gameObject)
        }
    }

    fireEnemyLaser() {
        if (this.timeSinceLastLaser >= this.laserBuffer) {
            this.timeSinceLastLaser = 0

            let enemyLaser = this.enemyLaserPool.getLaser("MainShip", this.enemyLaserDamage, this.enemyLaserSpeed, "enemy", -1, 
                {laserColor: "yellow", laserRotation: Math.PI, laserXScale: 0.25, laserYScale: 0.5})
            
            enemyLaser.transform.position = this.transform.position.clone()
            enemyLaser.transform.position.plusEquals(new Vector2(20, 55))
        }
    }

    reset() {
        this.gameObject.getComponent(Health).health = 3

        this.active = false
        this.gameObject.layer = "inactive"
        this.transform.position = new Vector2(-1075, -1075)
    }

    onCollisionStay(other) {
        if (!this.active || !other.tags || !other.tags.includes("MainShip"))
            return

        this.pool.release(this.gameObject)

        let gameObjects = GameObject.findGameObjectsWithTag("PlayerHealth")
        for (const gameObject of gameObjects) {
            gameObject.broadcastMessage("updatePlayerHealth", [this.shipCollisionDamage])
        }
    }
}