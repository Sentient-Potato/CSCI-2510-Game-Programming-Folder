class LaserPoolController extends Component{
    start(){
        const LASER_POOL_SIZE = 200
        this.laserPool = new ObjectPooler(() => {return this.createLaser()}, LASER_POOL_SIZE)
    }

    getLaser(targetTag, laserDamage, laserSpeed, direction = 1, {laserXScale = 1, laserYScale = 1, laserRotation = 0, laserColor = "magenta"} = {}) {
        const laser = this.laserPool.get()
        const laserController = laser.getComponent(LaserController)

        // Logic based
        laserController.pool = this.laserPool
        laserController.active = true
        laserController.targetTag = targetTag
        laserController.damage = laserDamage
        laserController.speed = laserSpeed
        laserController.direction = direction

        // Visual based
        laser.getComponent(Polygon).fillStyle = laserColor
        laser.transform.scale = new Vector2(laserXScale, laserYScale)
        laser.transform.rotation = laserRotation

        return laser
    }

    createLaser() {
        return instantiate(new LaserGameObject(), new Vector2(-1000, -1000))
    }
}
