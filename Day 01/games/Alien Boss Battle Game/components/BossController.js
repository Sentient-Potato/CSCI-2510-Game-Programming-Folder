class BossController extends Component {
    direction = 1

    laserTier = 1

    topLaserTimer = 0
    middleLaserTimer = 0
    bottomLaserTimer = 0

    topLaserInterval = 1
    middleLaserInterval = 1
    bottomLaserInterval = 1

    summonMinionTimer = 0
    summonMinionInterval = 4

    disableLasers = false
    disableMinions = false

    minionSpeed = Math.random() * 120 + 120
    minionCollisionDamage = 50
    minionLaserInterval = 1.5

    start() {
        this.laserController = new EnemyLaserController()
        this.gameObject.addComponent(this.laserController)
        
        const MINION_POOL_SIZE = 2

        this.minionPool = new ObjectPooler(() => {return this.createEnemyShip()}, MINION_POOL_SIZE)
        // this.enemyLaserPool = new ObjectPooler(() => {return this.createEnemyLaser()}, ENEMY_LASER_POOL_SIZE)
    }

    update() {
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
            if (this.laserTier == 1) {
                this.middleLaserTimer += Time.deltaTime

                if (this.middleLaserTimer >= this.middleLaserInterval) {
                    this.middleLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.middleLaserInterval = Math.random() * 3 + 0.1
                }
            }
//    fireEnemyLaser(laserSpeed, laserDamage, laserXScale, laserYScale, addXPosition, addYPosition) 

            if (this.laserTier == 2) {
                this.topLaserTimer += Time.deltaTime
                this.bottomLaserTimer += Time.deltaTime
            
                if (this.topLaserTimer >= this.topLaserInterval) {
                    this.topLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.topLaserInterval = Math.random() * 1.6 + 0.1
                }
                if (this.bottomLaserTimer >= this.bottomLaserInterval) {
                    this.bottomLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.bottomLaserInterval = Math.random() * 3 + 0.1
                }
            }
            
            if (this.laserTier == 3) {
                this.topLaserTimer += Time.deltaTime
                this.middleLaserTimer += Time.deltaTime
                this.bottomLaserTimer += Time.deltaTime
            
                if (this.topLaserTimer >= this.topLaserInterval) {
                    this.topLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.topLaserInterval = Math.random() * 1.6 + 0.1
                }

                if (this.middleLaserTimer >= this.middleLaserInterval) {
                    this.middleLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.middleLaserInterval = Math.random() * 3 + 0.1
                }

                if (this.bottomLaserTimer >= this.bottomLaserInterval) {
                    this.bottomLaserTimer = 0
                    this.laserController.fireEnemyLaser(300, 1, 0.75, 0.6, 0, 225, "red")
                    this.bottomLaserInterval = Math.random() * 3 + 0.1
                }
            }
        }

        if (this.disableMinions) {
            return
        }
        else {
            this.summonMinion()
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
        minion.transform.position.y += Math.random() * 300 + 75
       }
    }

    createEnemyShip() {
        return instantiate(new EnemyShipGameObject(), new Vector2(-1075, -1075))
    }
}