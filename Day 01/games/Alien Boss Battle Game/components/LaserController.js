class LaserController extends Component{
    pool
    start() {
        this.direction = 1
        this.speed = 200
        this.targetTag = "Enemy"
        this.damage = 1

        this.active = false
    }

    update(){
        if (!this.active) {
            return
        }

        this.transform.position.x += Time.deltaTime * this.speed * this.direction

        if(this.transform.position.x > Globals.maxXcoordinate + 250 || this.transform.position.x < 90){
            this.pool.release(this.gameObject)
            console.log("Laser 'Out-of-Bounds' release")
        }
    }


    reset() {
        this.active = false
        this.transform.position = new Vector2(-2000, -2000)
    }

    onCollisionStay(other) {
        console.log("Target hit")
        // console.log("Collision Object:", other)
        // console.log("Object Name:", other.name)
        // console.log("Object Tags:", other.tags)
        // console.log("Target Tag:", this.targetTag)
        if (!this.active) {
            return
        }
        // BUG HERE!
        // other.tags[1] is undefined. other.tags.includes(this.targetTag) returns false. Because of this, the collision code stops. 
        if (!other.tags || !other.tags.includes(this.targetTag)) { 
            return
        }
        
        let health = other.getComponent(Health)
        this.pool.release(this.gameObject)
        console.log("Laser 'Collision' release")

        if (health) 
            health.health -= this.damage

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
        return true
    }
}
