class UpdateComponent extends Component {
    speed = 350
    canMove = true
    laserSpeed = 200
    laserDamage = 5
    
    start() {
        this.timeSinceLastLaser = 0
        this.laserBuffer = 0.25

        this.laserPool = GameObject.findGameObjectsWithTag("LaserPool")[0].getComponent(LaserPoolController)

        // const LASER_POOL_SIZE = 75

        // this.playerLaserPool = new ObjectPooler(() => {return this.createLaser()}, LASER_POOL_SIZE)
    }

    update() {
        if(Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD"))
            this.transform.position.x = this.gameObject.transform.position.x + Time.deltaTime * this.speed

        if(Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA"))
            this.transform.position.x = this.gameObject.transform.position.x - Time.deltaTime * this.speed
        
        if(Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW")) 
            this.transform.position.y = this.gameObject.transform.position.y - Time.deltaTime * this.speed

        if(Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS"))
            this.transform.position.y = this.gameObject.transform.position.y + Time.deltaTime*  this.speed

        this.fireLaser()

        if (this.gameObject.transform.position.y <= 0)
            this.gameObject.transform.position.y = 0
        if (this.gameObject.transform.position.y >= Globals.maxYcoordinate - 40)
            this.gameObject.transform.position.y = Globals.maxYcoordinate - 40

        if (this.gameObject.transform.position.x <= 0)
            this.gameObject.transform.position.x = 0
        if (this.gameObject.transform.position.x >= Globals.maxXcoordinate - 300)
            this.gameObject.transform.position.x = Globals.maxXcoordinate - 300
        

        Camera.main.transform.position = this.transform.position.clone()

        if(this.gameObject.getComponent(Health).health <= 0){
            this.gameObject.destroy()
        }
    }

    fireLaser() {
        this.timeSinceLastLaser += Time.deltaTime

        if (this.timeSinceLastLaser > this.laserBuffer && Input.keysDown.includes("Space")) {
            this.timeSinceLastLaser = 0

            let laser = this.laserPool.getLaser("Enemy", this.laserDamage, this.laserSpeed, 1, "lime")

            laser.transform.position = this.transform.position.clone()
            //laser.transform.scale = new Vector2(0.5, 0.5)
        }
    }
}