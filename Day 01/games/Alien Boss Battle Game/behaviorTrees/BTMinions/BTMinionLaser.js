class BTMinionLaser {
    update(gameObject) {
        const enemyController = gameObject.getComponent(EnemyController)

        enemyController.fireEnemyLaser()
    }
}