git init 用于git初始化

git add <具体的文件> 添加git

git restore --staged <file>  撤销提交的文件

git commit -m "备注信息"

git reset --soft HEAD~1  # 回退到上一个提交，保留更改

git reset --hard HEAD~1 回退到上一个提交，不保留更改

git pull orgin matser 建议在git add之前拉去

git push orgin <具体的分支> 推送分支

git branch 是查看当前的本地分支

git checkout <分支>

git revert <提交的id> 本地回退了 ，再利用 git push origin master推送上去


git config --global user.name "Your Name" 添加账户

git config --global user.email "your.email@example.com" 添加邮箱

git config --list  # 查看所有配置

git config user.name  # 查看用户名

git config user.email  # 查看邮箱

ls ~/.ssh  # 查看是否存在 id_rsa（私钥）和 id_rsa.pub（公钥）

ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

cat ~/.ssh/id_rsa.pub  # 查看公钥

最后将公钥复制到对应的仓库里面

git checkout 切换分支

git checkout -b 创建分支并切换到该分支

git branch 查看本地所有分支

git branch -a 查看本地和远程所有分支

git branch -r 查看所有远程分支

git merge <branchname>分本某分支到当前分支

git pull等于git fetch + git merge

 git remote -v 得到的信息就是clone代码需要的url

git commit --amend --no-edit 追加后不做修改

git log | grep "xxxx" -B 5       查看对应的log以及显示log信息5行

git cherry-pick <commit-id>  将某个分支提交的代码合并到当前分支
