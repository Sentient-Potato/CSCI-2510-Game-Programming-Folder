class LaserController extends Component{
    pool = null
    start() {
        this.direction = 1
        this.speed = 120
        this.targetTag = "Enemy"
        this.damage = 1

        this.hit = false

        this.isActive = false
    }

    update(){
        if (!this.isActive || this.hit) {
            return
        }

        this.transform.position.x += Time.deltaTime * this.speed * this.direction

        if(this.transform.position.x > Globals.maxXcoordinate || this.transform.position.x < 90){
            //this.gameObject.destroy()
            this.pool.release(this.gameObject)
        }
    }


    reset() {
        this.hit = false
        this.isActive = false
        this.transform.position = new Vector2(-2000, -2000)
    }

    onCollisionStay(other) {
        if (!this.isActive || this.hit) {
            return
        }

        if (!other.tags || !other.tags.includes(this.targetTag)) 
            return

        this.hit = true
        
        let health = other.getComponent(Health)

        if (health) 
            health.health -= this.damage
        
        this.pool.release(this.gameObject)

        if (this.targetTag == "MainShip") {
            let gameObjects = GameObject.findGameObjectByType(Transform)
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updateHealth", [this.damage])
            }
        }

        if (this.targetTag == "Enemy") {
            let gameObjects = GameObject.findGameObjectByType(Transform)
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updateHealth", [this.damage])
                gameObject.broadcastMessage("updatePoints", [1])
            }
        }
    }
}
