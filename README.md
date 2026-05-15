# My Portfolio Website

This is a Next.js project for my personal portfolio.

To get started, take a look at src/app/page.tsx.

## Deployment Troubleshooting

### "Deployment Blocked" on Vercel
If you see an error saying the deployment was blocked because the author does not have contributing access:

1. **Verify Git Email**: Ensure your local git email matches your Vercel account email.
   ```bash
   git config user.email "your-email@example.com"
   ```
2. **Reset Author**: Fix the author of the last commit:
   ```bash
   git commit --amend --reset-author --no-edit
   ```
3. **Push**:
   ```bash
   git push --force
   ```

Note: Vercel's Hobby Plan does not support collaborators on private repositories. To allow others to contribute and deploy, the repository must be made **Public** or you must upgrade to a **Pro** plan.
