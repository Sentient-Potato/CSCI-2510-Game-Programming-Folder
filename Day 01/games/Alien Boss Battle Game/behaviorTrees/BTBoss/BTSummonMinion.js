class BTSummonMinion {
    update(gameObject) {
        const bossController = gameObject.getComponent(BossController)

        bossController.summonMinion()

        return BehaviorTree.RUNNING
    }

    reset() {

    }
}