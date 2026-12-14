class BehaviorTree extends Component{
    static RUNNING = 0
    static FAILED = 1
    static SUCCEEDED = 2

    root

    update(){
        this.root.update(this.gameObject)
    }
}

// Typically would have its own file
class BTSequence{
    constructor(children){
        this.children = children
        this.reset()
    }

    update(gameObject){
        const result = this.children[this.index].update(gameObject)
        if(result == BehaviorTree.RUNNING){
            
        }
        else{
            this.index = (this.index+1) % this.children.length
            this.children[this.index].reset()
        }
    }

    reset(){
        this.index = 0
        this.children[this.index].reset()
    }
}

class BTWait {
    constructor(duration) {
        this.duration = duration
        this.reset()
    }

    update() {
        if (Time.time > this.startTime + this.duration) {
            return BehaviorTree.SUCCEEDED
        }
        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
    }
}

class BTParallel {
    constructor(children) {
        this.children = children
    }

    update(gameObject) {
        // Like iteration/for loop/instanceof an array
        this.children.forEach(c=>c.update(gameObject))
    }

    reset() {
        this.children.forEach(c=>c.reset())
    }
}

class BTConditional {
    constructor(conditional, behavior) {
        this.conditional = conditional
        this.behavior = behavior
        this.reset()
    }

    update(gameObject) {
        let result = this.conditional.update(gameObject)

        if (result == BehaviorTree.SUCCEEDED) {
            return this.behavior.update(gameObject)
        }

        return BehaviorTree.RUNNING
    }

    reset() {
        this.conditional.reset()
        this.behavior.reset()
    }
}