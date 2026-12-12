class EnemyController extends Component{
    pool
    xDirection = -1

    // Default vaules here
    speed = 200
    shipCollisionDamage = 300

    yRandomTimer = 0
    yRandomInterval = Math.random() * 3 + 0.5
    ySpeed = Math.random() * 160 + 20
    yDirection = Math.random() < 0.5 ? 1 : -1
    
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

    }

    update(){
        if (!this.active) {
            return
        }
        
        this.timeSinceLastLaser += Time.deltaTime

        this.transform.position.x += Time.deltaTime * this.speed * this.xDirection

        this.yRandomTimer += Time.deltaTime
        if (this.yRandomTimer >= this.yRandomInterval) {
            this.yRandomTimer = 0

            this.yDirection = Math.random() < 0.5 ? 1 : -1
            this.ySpeed = Math.random() * 160 + 20
            
            this.yRandomInterval = Math.random() * 2 + 0.5
        }

        this.transform.position.y += Time.deltaTime * this.ySpeed * this.yDirection
        
        if(this.transform.position.x < 0 || this.transform.position.y < 0 || this.transform.position.y > Globals.maxYcoordinate - 60){
            //this.gameObject.destroy()
            this.pool.release(this.gameObject)
        }

        if(this.gameObject.getComponent(Health).health <= 0){
            //this.gameObject.destroy()
            this.pool.release(this.gameObject)

            let pointObjects = GameObject.findGameObjectByType(Transform)
                for (const pointObject of pointObjects) {
                    pointObject.broadcastMessage("updatePoints", [5])
                }
            return
        }

        if (!this.stopLasers) {
            this.fireEnemyLaser()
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
        let health = this.gameObject.getComponent(Health).health
        health = 3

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