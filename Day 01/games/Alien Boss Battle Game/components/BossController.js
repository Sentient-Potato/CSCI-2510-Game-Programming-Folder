class BossController extends Component {
    direction = 1

    summonMinionTimer = 0
    summonMinionInterval = 3

    minionCollisionDamage = 5
    minionLaserInterval = 1.5

    // Laser attributes
    bossLaserSpeed = 300
    bossLaserDamage = 2

    // Debug statements
    disableLasers = true
    disableMinions = false

    start() {
        this.bossSpeed = 100

        this.timeSinceLastLaserTOP = 0
        this.timeSinceLastLaserMID = 0
        this.timeSinceLastLaserBOT = 0


        this.laserBufferTOP = 0.25
        this.laserBufferMID = 0.25
        this.laserBufferBOT = 0.25

        this.bossHealth = this.gameObject.getComponent(Health).health

        this.bossLaserPool = GameObject.findGameObjectsWithTag("LaserPool")[0].getComponent(LaserPoolController)
        
        if (this.disableMinions) {
            return
        }

        this.BossBehaviorTree()

        const MINION_POOL_SIZE = 12
        this.minionPool = new ObjectPooler(() => {return this.createEnemyShip()}, MINION_POOL_SIZE)
    }

    update() { 
        this.minionSpeed = Math.random() * 260 + 120
        this.timeSinceLastLaserMID += Time.deltaTime 
            
        // this.transform.position.y += Time.deltaTime * this.bossSpeed * this.direction
        if (this.transform.position.y > Globals.maxYcoordinate-400) 
            this.direction = -1

        if (this.transform.position.y < 0)
            this.direction = 1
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
    // Literally just here so I don't get confused with all the other bullshit I did up above
    BossBehaviorTree() {
        const behaviorTree = new BehaviorTree()

        // AEUGH
        const phaseOne = new BTParallel([new BTBossMove(100), new BTBossLaser(1)])

        const phaseTwoParallel = new BTParallel([new BTBossMove(125), new BTBossLaser(2), new BTChangeColor("#9A0B0B")])
        const phaseTwo = new BTConditional(new BTBossCheckHealth(0.7), phaseTwoParallel)

        const phaseThreeParallel = new BTParallel([new BTBossMove(150), new BTBossLaser(3), new BTChangeColor("#7D0B0B")])
        const phaseThree = new BTConditional(new BTBossCheckHealth(0.3), phaseThreeParallel) 

        const bossDeath = new BTConditional(new BTBossCheckHealth(0), new BTBossDeath())


        const finalSequence = new BTParallel([phaseOne, phaseTwo, phaseThree, bossDeath, new BTSummonMinion()])

        behaviorTree.root = finalSequence


        this.gameObject.addComponent(behaviorTree) 
    }
}