class BTBossMove {
    constructor(bossSpeed) {
        this.bossSpeed = bossSpeed
        this.reset()
    }

    update(gameObject) {
        const bossController = gameObject.getComponent(BossController)

        gameObject.transform.position.y += this.bossSpeed * Time.deltaTime * bossController.direction

        return BehaviorTree.RUNNING
    }

    reset() {
        
    }
}