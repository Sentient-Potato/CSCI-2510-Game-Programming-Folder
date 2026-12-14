class BTBossDeath {
    update(gameObject) {
        gameObject.destroy()
        SceneManager.nextScene = WinningScene

        return BehaviorTree.SUCCEEDED
    }

    reset() {
        
    }
}

/*
        if(this.bossHealth <= 0) {
            this.gameObject.destroy()
            SceneManager.nextScene = WinningScene
        }
*/