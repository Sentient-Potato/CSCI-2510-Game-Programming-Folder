class UpdateComponent extends Component {
    speed = 350
    canMove = true
    laserSpeed = 275
    laserDamage = 2
    playerLaserColor = "pink"
    
    start() {
        this.timeSinceLastLaser = 0
        this.laserBuffer = 0.25

        // Power-Up stuff
        this.powerType = ""
        this.powerUpActive = false
        this.powerUpTimer = 0
        this.powerUpDuration = 4

        this.playerDefaultMoveSpeed = this.speed
        this.playerDefaultLaserSpeed = this.laserSpeed
        this.playerDefaultDamage = this.laserDamage
        this.defaultLaserBuffer = 0.25

        this.laserPool = GameObject.findGameObjectsWithTag("LaserPool")[0].getComponent(LaserPoolController)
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

        
        if (!this.powerUpActive) {
            return
        }

        this.powerUpTimer += Time.deltaTime

        if (this.powerType == "damage") {
            this.laserDamage = 5
            this.laserSpeed = 300
            this.gameObject.getComponent(Polygon).fillStyle = "DeepPink"
        }

        if (this.powerType == "speed") {
            this.speed = 550
            this.laserSpeed = 450
            this.laserBuffer = 0.15
        }

        if (this.powerUpTimer >= this.powerUpDuration) {
            this.deactivatePower()
        }

        if(this.gameObject.getComponent(Health).health <= 0){
            this.gameObject.destroy()
            SceneManager.nextScene = GameOverScene
        }
    }

    activatePower(type) {
        this.powerType = type
        this.powerUpActive = true
        this.powerUpTimer = 0
    }

    deactivatePower() {
        this.powerUpActive = false
        this.powerUpTimer = 0

        this.laserDamage = this.playerDefaultDamage
        this.speed = this.playerDefaultMoveSpeed
        this.laserSpeed = this.playerDefaultLaserSpeed
        this.laserBuffer = this.defaultLaserBuffer
        this.gameObject.getComponent(Polygon).fillStyle = "pink"
    }

    fireLaser() {
        this.timeSinceLastLaser += Time.deltaTime

        if (this.timeSinceLastLaser > this.laserBuffer && Input.keysDown.includes("Space")) {
            this.timeSinceLastLaser = 0

            let laser = this.laserPool.getLaser("Enemy", this.laserDamage, this.laserSpeed, "player", 1, 
                {laserColor: "lime", laserXScale: 0.25, laserYScale: 0.5})

            laser.transform.position = this.transform.position.clone()
        }
    }
}