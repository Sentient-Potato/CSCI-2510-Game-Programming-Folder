class PowerUpController extends Component{
    pool

    start(){
        this.active = false
    }

    update(){
        if (!this.active) {
            return
        }
        
    }

    setPowerType(type) {
        this.powerType = type

        let powerUpObject = this.gameObject.getComponent(Polygon)

        if (type == "heal") {
            powerUpObject.points = Assets.cross
            powerUpObject.fillStyle = "SpringGreen"
        }
        
        else if (type == "damage") {
            powerUpObject.points = Assets.sword
            powerUpObject.fillStyle = "OrangeRed"
        }

        else if (type == "speed") {
            powerUpObject.points = Assets.speedArrow
            powerUpObject.fillStyle = "DodgerBlue"
        }
    }

    reset() {
        this.active = false
        this.gameObject.layer = "inactive"
        this.gameObject.points = Assets.square
        this.transform.position = new Vector2(-1100, -1100)
    }

    onTriggerStay(other) {
        if (!this.active) {
            return
        }

        if (other.tags && other.tags.includes("MainShip")) {
            if (this.powerType == "heal") {
                let healing = Globals.playerMaxHealth * 0.2

                let playerHealth = GameObject.findGameObjectsWithTag("PlayerHealth")

                for (const playerHealthObject of playerHealth) {
                    playerHealthObject.broadcastMessage("updatePlayerHealth", [-healing])
                }
                
            }
            else {
                let playerController = other.getComponent(UpdateComponent)
                playerController.activatePower(this.powerType)
            }
            
            let powerUp = GameObject.findGameObjectsWithTag("PowerUpSpawner")[0].getComponent(PowerUpSpawner)
            powerUp.powerUpsActive -= 1

            this.pool.release(this.gameObject)
        }
    }
}

/*
        if (this.targetTag == "MainShip") {
            let gameObjects = GameObject.findGameObjectsWithTag("PlayerHealth")
            for (const gameObject of gameObjects) {
                gameObject.broadcastMessage("updatePlayerHealth", [this.damage])
            }
*/