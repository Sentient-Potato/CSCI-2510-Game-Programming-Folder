// These classes should be in its own file
class BTDoNothing {
    // Every node has to return RUNNING, FAILED, or SUCCEEDED
    update(gameObject) {
        return BehaviorTree.RUNNING
    }
    
    reset() {
    }
}

class BTFire {
    update(gameObject) {
        instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone(), Math.PI)
        return BehaviorTree.SUCCEEDED
    }
    reset() {

    }
}

class BTMove {
    constructor(speed, duration) {
        this.speed = speed
        this.duration = duration
        this.reset()
    }
    
    update(gameObject) {
        if (Time.time > this.startTime + this.duration) {
            return BehaviorTree.SUCCEEDED
        }
        // Implied else
        gameObject.transform.position.x += this.speed * Time.deltaTime
        return BehaviorTree.RUNNING
    }
    reset() {
        this.startTime = Time.time
    }
}
// Not working as intended. Look at GIT code to check for error
class EnemyGameObject extends GameObject{
    constructor(){
        super("Enemy", ["Enemy"], "ships")
        this.addComponent(new Polygon(), {fillStyle: "seagreen", points:Assets.shape})
        //this.addComponent(new EnemyController())
        this.addComponent(new Health(), {health: 2})
        this.addComponent(new Collider())

        const behaviorTree = new BehaviorTree()
        // Build a tree

        const sequence = new BTSequence([new BTMove(200, 2), new BTMove(-200, 2)])
        const fireSequence = new BTSequence([new BTWait(1.25), new BTFire()])

        behaviorTree.root = new BTParallel([sequence, fireSequence])
        this.addComponent(behaviorTree)
    }
}