class EnemyLaserController extends Component {
    // The default settings
    laserSpeed = 100
    laserDamage = 1
    laserXScale = 1
    laserYScale = 1
    laserColor = "magenta"
    addXPosition = 0
    addYPosition = 0
    targetTag = "MainShip"
    // start() {
    //     this.timeSinceLastLaser = 0
    //     this.laserBuffer = 0.25

    //     const LASER_POOL_SIZE = 100

    //     this.pool = new ObjectPooler(() => {return this.createLaser()}, LASER_POOL_SIZE)
    // }

    start() {
        const ENEMY_LASER_POOL_SIZE = 300

        this.enemyLaserPool = new ObjectPooler(() => {return this.createEnemyLaser()}, ENEMY_LASER_POOL_SIZE)
    }

    // fireLaser(laserSpeed, laserDamage, laserXScale, laserYScale, laserColor, addXPosition, addYPosition) {

    //     let enemyLaser = new LaserGameObject()
    //     enemyLaser.transform.scale = new Vector2(laserXScale, laserYScale)
    //     let objectPosition = this.transform.position
    //     instantiate(enemyLaser, new Vector2(objectPosition.x + addXPosition, objectPosition.y + addYPosition), Math.PI)
    //     enemyLaser.getComponent(Polygon).fillStyle = laserColor
    //     enemyLaser.getComponent(LaserController).direction = -1
    //     enemyLaser.getComponent(LaserController).targetTag = "MainShip"
    // }

    fireEnemyLaser(laserSpeed, laserDamage, laserXScale, laserYScale, addXPosition, addYPosition, laserColor) {
        const enemyLaser = this.enemyLaserPool.get()
        const enemyLaserController = enemyLaser.getComponent(LaserController)
        let objectPosition = this.transform.position

        enemyLaserController.pool = this.enemyLaserPool
        enemyLaserController.active = true
        enemyLaserController.targetTag = "MainShip"
        enemyLaserController.direction = -1
        enemyLaserController.speed = laserSpeed
        enemyLaserController.damage = laserDamage

        enemyLaser.getComponent(Polygon).fillStyle = laserColor
        enemyLaser.transform.scale = new Vector2(laserXScale, laserYScale)
        enemyLaser.transform.position = new Vector2(objectPosition.x + addXPosition, objectPosition.y + addYPosition)
    }

    createEnemyLaser() {
        return instantiate(new LaserGameObject(), new Vector2(-1050, -1050), Math.PI)
    }

}
/*
    fireLaser() {
        this.timeSinceLastLaser += Time.deltaTime

        if (this.timeSinceLastLaser > this.laserBuffer && Input.keysDown.includes("Space")) {
            this.timeSinceLastLaser = 0

            const laser = this.pool.get()
            const laserController = laser.getComponent(LaserController)

            laserController.pool = this.pool
            laserController.active = true
            laserController.targetTag = "Enemy"

            laser.getComponent(Polygon).fillStyle = "lime"
            laser.transform.position = this.transform.position.clone()
        }
    }

    createLaser() {
        return instantiate(new LaserGameObject(), new Vector2(-1000, -1000))
    }
*/