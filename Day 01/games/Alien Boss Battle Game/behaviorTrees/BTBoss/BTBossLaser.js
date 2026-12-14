class BTBossLaser {
    constructor(laserTier) {
        this.laserTier = laserTier
        this.reset()
    }

    update(gameObject) {
        const bossController = gameObject.getComponent(BossController)

        if (this.laserTier == 2) {
            bossController.timeSinceLastLaserTOP += Time.deltaTime
            bossController.timeSinceLastLaserBOT += Time.deltaTime

            bossController.fireTopLaser()
            bossController.fireBottomLaser()
        }

        if (this.laserTier == 3) {
            bossController.timeSinceLastLaserTOP += Time.deltaTime
            bossController.timeSinceLastLaserBOT += Time.deltaTime

            bossController.fireTopLaser()
            bossController.fireMiddleLaser()
            bossController.fireBottomLaser()
        }

        else {
            bossController.fireMiddleLaser()
        }

        return BehaviorTree.RUNNING
    }

    reset() {

    }
}