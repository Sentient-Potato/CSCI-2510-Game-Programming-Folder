class PowerUpSpawner extends Component{
    spawnTimer = 0
    spawnBuffer = 10

    start(){
        this.powerUpPool = GameObject.findGameObjectsWithTag("PowerUpPool")[0].getComponent(PowerUpPoolController)

        this.powerTypes = ["heal", "damage", "speed"]

        this.powerUpsActive = 0
    }

    update(){
        if (this.powerUpsActive == 8) {
            return
        }

        this.spawnTimer += Time.deltaTime

        if (this.spawnTimer >= this.spawnBuffer) {
            this.spawnTimer = 0
            this.spawnPowerUp()
        }
        
    }

    spawnPowerUp() {
        let randomPowerTypeINDEX = Math.floor(Math.random() * this.powerTypes.length)
        let randomPowerType = this.powerTypes[randomPowerTypeINDEX]

        let x = Math.random() * (Globals.maxXcoordinate - 600) + 200
        let y = Math.random() * (Globals.maxYcoordinate - 100) + 50

        let position = new Vector2(x, y)

        this.powerUpsActive += 1

        this.powerUpPool.getPowerUp(randomPowerType, position)
    }
}
