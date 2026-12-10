class EnemyController extends Component{
    pool
    xDirection = -1

    // Default vaules here
    speed = 200
    shipCollisionDamage = 5
    minionLaserInterval = 1.5

    laserTimer = 0

    yRandomTimer = 0
    yRandomInterval = Math.random() * 3 + 0.5
    ySpeed = Math.random() * 160 + 20
    yDirection = Math.random() < 0.5 ? 1 : -1

    // sort of a debug statement to stop enemies from firing lasers
    stopLasers = false

    start() {
        this.laserController = new EnemyLaserController()
        this.gameObject.addComponent(this.laserController)

        this.active = false
    }

    update(){
        if (!this.active) {
            return
        }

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
            this.laserTimer += Time.deltaTime
            if (this.laserTimer >= this.minionLaserInterval) {
                this.laserTimer = 0
                this.laserController.fireEnemyLaser(300, 1, 0.5, 0.25, 50, 55, "yellow")
                // fireEnemyLaser(laserSpeed, laserDamage, laserXScale, laserYScale, addXPosition, addYPosition, laserColor)
                this.minionLaserInterval = Math.random() * 1 + 0.5
            }
        }
    }

    reset() {
        let health = this.gameObject.getComponent(Health)
        health = 3
        this.active = false
        this.transform.position = new Vector2(-1075, -1075)
    }

    onCollisionStay(other) {
        if (!this.active || !other.tags || !other.tags.includes("MainShip"))
            return

        let mainShipHealth = other.getComponent(Health)
        this.pool.release(this.gameObject)

        if (mainShipHealth)
            mainShipHealth.health -= this.shipCollisionDamage

        let gameObjects = GameObject.findGameObjectsWithTag("MainShip")
        for (const gameObject of gameObjects) {
            gameObject.broadcastMessage("updatePlayerHealth", [this.shipCollisionDamage])
        }
    }
}
/*

        if (this.targetTag == "MainShip") {
            let gameObjects = GameObject.findGameObjectByType(Transform)
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updatePlayerHealth", [this.damage])
            }
        }

        if (this.targetTag == "Enemy") {
            let gameObjects = GameObject.findGameObjectsWithTag("Enemy")
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updateBossHealth", [this.damage])
                gameObject.broadcastMessage("updatePoints", [1])
                //this.pool.release(this.gameObject)
            }
        }
    }
*/

