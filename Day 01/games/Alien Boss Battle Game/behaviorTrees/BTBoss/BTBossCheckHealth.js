class BTBossCheckHealth {
    constructor(healthPercentile) {
        this.healthPercentile = healthPercentile
        this.reset()
    }

    update(gameObject) {
        let bossHealth = gameObject.getComponent(Health).health
        let bossMaxHealth = Globals.bossMaxHealth

        let healthPercentage = bossHealth / bossMaxHealth

        if (healthPercentage <= this.healthPercentile) {
            return BehaviorTree.SUCCEEDED
        }

        return BehaviorTree.FAILED
    }

    reset() {

    }
}