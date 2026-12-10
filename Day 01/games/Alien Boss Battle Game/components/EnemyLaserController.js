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

    start() {
        const ENEMY_LASER_POOL_SIZE = 50

        this.enemyLaserPool = new ObjectPooler(() => {return this.createEnemyLaser()}, ENEMY_LASER_POOL_SIZE)
    }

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