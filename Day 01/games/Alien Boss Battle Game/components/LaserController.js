class LaserController extends Component{
    start() {
    this.direction = 1
    this.speed = 120
    this.targetTag = "Enemy"
    this.damage = 1

    this.hit = false

    this.isActive = true
    }

    update(){
        if (!this.isActive) {
            return
        }

        if (this.hit)
            return

        this.transform.position.x += Time.deltaTime * this.speed * this.direction

        if(this.transform.position.x > Globals.maxXcoordinate || this.transform.position.x < 90){
            //this.gameObject.destroy()
            this.isActive = false
            return
        }

    }

    reset(obj) {
        this.active = false
        obj.transform.position = new Vector2(-1000, -1000)
    }

    onCollisionStay(other) {
        if (!this.isActive) {
            return
        }

        if (this.hit)
            return

        if (!other.tags || !other.tags.includes(this.targetTag)) 
            return

        this.hit = true
        
        let health = other.getComponent(Health)

        if (health) 
            health.health -= this.damage
        
        //this.gameObject.destroy()
        this.isActive = false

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

/*
class squareObjectController extends Component{
    start(){
        this.randomCreateAttr = true
        this.active = false
        const SQUARE_POOL_SIZE = 5
        this.pool = new ObjectPooler(() => {return this.createSquare()}, SQUARE_POOL_SIZE)
        
    }

    update(){
        if (Input.mouseButtonsDownThisFrame.includes(0)) {
            console.log("Left mouse button has been clicked.")
            const square = this.pool.get()

            square.transform.position = this.mousePos()
            this.randomColor(square)
        }

        if (Input.keysDownThisFrame.includes("Backspace")) {
            console.log("Backspace has been pressed")
            if (this.pool.active.length > 0) {
                let square = this.pool.active[this.pool.active.length - 1]

                this.pool.release(square)
            }
        }
    }

    createSquare() {
        if (!this.randomCreateAttr) {
            let square = instantiate(new squareGameObject(), new Vector2(-1000, -1000))
            square.active = false
            return square
        }

    reset(obj) {
        this.active = false
        obj.transform.position = new Vector2(-1000, -1000)
    }
*/
