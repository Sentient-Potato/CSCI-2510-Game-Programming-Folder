class BTMinionLaser {
    update(gameObject) {
        const enemyController = gameObject.getComponent(EnemyController)

        enemyController.fireEnemyLaser()

        return BehaviorTree.RUNNING
    }
}