class LaserController extends Component{
    pool
    start() {
        this.direction = 1
        this.speed = 200
        this.targetTag = ""
        this.damage = 1
        this.laserType = ""

        this.active = false
    }

    update(){
        if (!this.active) {
            return
        }

        this.transform.position.x += Time.deltaTime * this.speed * this.direction

        if(this.transform.position.x > Globals.maxXcoordinate + 250 || this.transform.position.x < 90){
            this.pool.release(this.gameObject)
        }
    }

    reset() {
        this.active = false
        this.gameObject.layer = "inactive"
        this.transform.position = new Vector2(-1000, -1000)
    }

    onTriggerStay(other) {
        if (!this.active) {
            return
        }

        if (other.tags && other.tags.includes("Laser")) {

            let otherLaser = other.getComponent(LaserController)

            if (otherLaser && otherLaser.active && otherLaser.laserType != this.laserType) {
                this.pool.release(this.gameObject)
                otherLaser.pool.release(other)
            }

            return
        }

        if (!other.tags || !other.tags.includes(this.targetTag)) { 
            return
        }
        
        let health = other.getComponent(Health)
        this.pool.release(this.gameObject)

        if (health) 
            health.health -= this.damage

        if (this.targetTag == "MainShip") {
            let gameObjects = GameObject.findGameObjectsWithTag("PlayerHealth")
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updatePlayerHealth", [this.damage])
            }
        }

        if (this.targetTag == "Enemy") {
            let enemies = GameObject.findGameObjectsWithTag("Enemy")

            for (const enemy of enemies) {
                enemy.broadcastMessage("updateBossHealth", [this.damage])
            }

            let points = GameObject.findGameObjectsWithTag("Points")

            for (const pointsObject of points) {
                pointsObject.broadcastMessage("updatePoints", [1])
            }
        }
    }
}
