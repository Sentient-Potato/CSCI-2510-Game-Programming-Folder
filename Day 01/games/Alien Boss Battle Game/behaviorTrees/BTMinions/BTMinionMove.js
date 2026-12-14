class BTMinionMove {
    constructor() {
        this.reset()
    }
    update(gameObject) {
        let enemyController = gameObject.getComponent(EnemyController)

        gameObject.transform.position.x -= Time.deltaTime * enemyController.speed

        this.yRandomTimer += Time.deltaTime
        if (this.yRandomTimer >= this.yRandomInterval) {
            this.yRandomTimer = 0

            this.yDirection = Math.random() < 0.5 ? 1 : -1
            this.ySpeed = Math.random() * 160 + 20
            
            this.yRandomInterval = Math.random() * 2 + 0.5
        }

        gameObject.transform.position.y += Time.deltaTime * this.ySpeed * this.yDirection

        return BehaviorTree.RUNNING
    }

    reset() {
        this.yRandomTimer = 0
        this.yRandomInterval = Math.random() * 3 + 0.5
        this.ySpeed = Math.random() * 160 + 20
        this.yDirection = Math.random() < 0.5 ? 1 : -1
    }
}