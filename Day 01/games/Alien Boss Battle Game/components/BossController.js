class BossController extends Component {
    direction = 1

    //laserTier = 1

    topLaserTimer = 0
    middleLaserTimer = 0
    bottomLaserTimer = 0

    topLaserInterval = 1
    middleLaserInterval = 1
    bottomLaserInterval = 1

    summonMinionTimer = 0
    summonMinionInterval = 3

    minionSpeed = Math.random() * 160 + 120
    minionCollisionDamage = 50
    minionLaserInterval = 1.5

    // Laser attributes
    bossLaserSpeed = 300
    bossLaserDamage = 5

    // Debug statements
    disableLasers = false
    disableMinions = false

    start() {
        // this.laserController = new EnemyLaserController()
        // this.gameObject.addComponent(this.laserController)

        this.timeSinceLastLaserTOP = 0
        this.timeSinceLastLaserMID = 0
        this.timeSinceLastLaserBOT = 0


        this.laserBufferTOP = 0.25
        this.laserBufferMID = 0.25
        this.laserBufferBOT = 0.25

        this.bossLaserPool = GameObject.findGameObjectsWithTag("LaserPool")[0].getComponent(LaserPoolController)
        
        if (this.disableMinions) {
            return
        }
        const MINION_POOL_SIZE = 12
        this.minionPool = new ObjectPooler(() => {return this.createEnemyShip()}, MINION_POOL_SIZE)
    }

    update() { 
        this.timeSinceLastLaserMID += Time.deltaTime 

        if(this.gameObject.getComponent(Health).health <= 0)
            this.gameObject.destroy()

        this.transform.position.y += Time.deltaTime * 100 * this.direction
        if (this.transform.position.y > Globals.maxYcoordinate-400) 
            this.direction = -1

        if (this.transform.position.y < 0)
            this.direction = 1

        if (this.disableLasers) {
            return
        }
        else {
            let bossHealth = this.gameObject.getComponent(Health).health
            let bossMaxHealth = Globals.bossHealth

            let bossHealthPercent = (bossHealth/bossMaxHealth) * 100
            
            if (bossHealthPercent <= 80) {
                this.timeSinceLastLaserTOP += Time.deltaTime
                this.timeSinceLastLaserBOT += Time.deltaTime
                this.fireTopLaser()
                this.fireBottomLaser()
            }

            if (bossHealthPercent <= 50) {
                this.fireTopLaser()
                this.fireMiddleLaser()
                this.fireBottomLaser()
            }

            if (bossHealthPercent <= 0) {
                return
            }

            else {
                this.fireMiddleLaser()
            }

        }
        
        if (this.disableMinions) {
            return
        }
        else {
            this.summonMinion()
        }
    }

    fireTopLaser() {
        if (this.timeSinceLastLaserTOP >= this.laserBufferTOP) {
            this.timeSinceLastLaserTOP = 0
            this.laserBufferTOP = Math.random() * 2 + 0.1

            let bossLaser = this.bossLaserPool.getLaser("MainShip", this.bossLaserDamage, this.bossLaserSpeed, "enemy", -1, 
                {laserColor: "red", laserRotation: Math.PI, laserXScale: 0.75, laserYScale: 0.8})
            
            bossLaser.transform.position = this.transform.position.clone()
            bossLaser.transform.position.plusEquals(new Vector2(40, 100)) 
        }       
    }

    fireMiddleLaser() {
        if (this.timeSinceLastLaserMID >= this.laserBufferMID) {
            this.timeSinceLastLaserMID = 0
            this.laserBufferMID = Math.random() * 2 + 0.1

            let bossLaser = this.bossLaserPool.getLaser("MainShip", this.bossLaserDamage, this.bossLaserSpeed, "enemy", -1, 
                {laserColor: "red", laserRotation: Math.PI, laserXScale: 0.75, laserYScale: 0.8})
            
            bossLaser.transform.position = this.transform.position.clone()
            bossLaser.transform.position.plusEquals(new Vector2(40, 225))
        }
    }

    fireBottomLaser() {
        if (this.timeSinceLastLaserBOT >= this.laserBufferBOT) {
            this.timeSinceLastLaserBOT = 0
            this.laserBufferBOT = Math.random() * 2 + 0.1

            let bossLaser = this.bossLaserPool.getLaser("MainShip", this.bossLaserDamage, this.bossLaserSpeed, "enemy", -1, 
                {laserColor: "red", laserRotation: Math.PI, laserXScale: 0.75, laserYScale: 0.8})
            
            bossLaser.transform.position = this.transform.position.clone()
            bossLaser.transform.position.plusEquals(new Vector2(40, 350)) 
        }
    }

    summonMinion() {
       this.summonMinionTimer += Time.deltaTime

       if (this.summonMinionTimer >= this.summonMinionInterval) {
        this.summonMinionTimer = 0
        const minion = this.minionPool.get()
        const minionController = minion.getComponent(EnemyController)

        minionController.pool = this.minionPool
        minionController.active = true
        minionController.speed = this.minionSpeed
        minionController.shipCollisionDamage = this.minionCollisionDamage
        minionController.laserInterval = this.minionLaserInterval

        minion.getComponent(Polygon).fillStyle = "Maroon"
        minion.transform.position = this.transform.position.clone()
        minion.layer = "ships"
        minion.transform.position.y += Math.random() * 300 + 75
       }
    }

    createEnemyShip() {
        return instantiate(new EnemyShipGameObject(), new Vector2(-1075, -1075))
    }
}