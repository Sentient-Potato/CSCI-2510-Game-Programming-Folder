class BTMinionDeath {
    update(gameObject) {
        let enemyHealth = gameObject.getComponent(Health).health
        let enemyController = gameObject.getComponent(EnemyController)

        if (!enemyController.active) {
            return BehaviorTree.RUNNING
        }

        if (enemyHealth <= 0) {
            enemyController.active = false
            enemyController.pool.release(gameObject)

            let pointObjects = GameObject.findGameObjectByType(Transform)
                for (const pointObject of pointObjects) {
                    pointObject.broadcastMessage("updatePoints", [5])
                }
            return BehaviorTree.RUNNING
        }
        return BehaviorTree.RUNNING
    }

    reset() {

    }
}