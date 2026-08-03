export const mockDocuments = [
  {
    id: 'machine-learning-pdf',
    name: 'machine_learning.pdf',
    size: '4.8 MB',
    pages: 42,
    chunks: 156,
    uploadedAt: '2 hours ago',
  },
  {
    id: 'research-paper-pdf',
    name: 'research_paper.pdf',
    size: '2.1 MB',
    pages: 18,
    chunks: 72,
    uploadedAt: '1 day ago',
  },
  {
    id: 'lecture-notes-pdf',
    name: 'lecture_notes.pdf',
    size: '1.2 MB',
    pages: 10,
    chunks: 35,
    uploadedAt: '3 days ago',
  }
];

export const mockSuggestions = {
  'machine-learning-pdf': [
    'What is gradient descent?',
    'Explain the difference between supervised and unsupervised learning.',
    'What is the role of loss functions?',
    'Summarize this document.'
  ],
  'research-paper-pdf': [
    'Summarize this document.',
    'What are the key concepts?',
    'Explain the main findings.',
    'What conclusions does the author make?'
  ],
  'lecture-notes-pdf': [
    'Summarize this document.',
    'What are the main concepts covered?',
    'Give a breakdown of the equations mentioned.',
    'What is the key takeaway?'
  ]
};

export const mockQADatabase = {
  'what is gradient descent?': {
    answer: `**Gradient descent** is an optimization algorithm used to minimize a loss function by iteratively adjusting model parameters. It works by calculating the gradient (derivative) of the loss function with respect to each parameter and taking steps in the direction of the steepest descent.

Here is the mathematical update rule for a parameter $\\theta$:
\`\`\`python
# Gradient Descent Parameter Update
theta = theta - learning_rate * gradient
\`\`\`

Key aspects of gradient descent include:
1. **Learning Rate ($\\alpha$):** A hyperparameter that controls the step size taken in each iteration. If it is too small, convergence is slow; if it is too large, the algorithm might overshoot the minimum.
2. **Types of Gradient Descent:**
   * **Batch Gradient Descent:** Computes gradients using the entire training set.
   * **Stochastic Gradient Descent (SGD):** Computes gradients using one random sample at a time, resulting in faster but noisier updates.
   * **Mini-batch Gradient Descent:** Computes gradients using small batches of data, balancing speed and stability.`,
    sources: [
      {
        document: 'machine_learning.pdf',
        page: 12,
        text: 'Gradient descent works by calculating the partial derivative of the cost function J(theta) with respect to the parameters theta_j. The parameters are updated simultaneously: theta_j := theta_j - alpha * (partial / partial theta_j) J(theta), where alpha is the learning rate.'
      },
      {
        document: 'machine_learning.pdf',
        page: 14,
        text: 'Stochastic Gradient Descent (SGD) is an alternative where the gradient is estimated using only a single training sample. While noisier, it allows for online learning and can escape local minima. Mini-batch gradient descent operates on smaller groups of size m (typically 32 to 256).'
      }
    ]
  },
  'explain the difference between supervised and unsupervised learning.': {
    answer: `Supervised and Unsupervised Learning are the two primary categories of Machine Learning, distinguished by the nature of their training data:

### Supervised Learning
In supervised learning, the model is trained on **labeled data**, which means that each training example is paired with its corresponding correct output label.
* **Goal:** Learn a mapping function $f(x)$ from input variables $x$ to output variables $y$.
* **Common Algorithms:** Linear Regression, Support Vector Machines (SVM), Random Forests, Neural Networks.
* **Sub-types:**
  * *Regression:* Predicts a continuous output (e.g., house prices).
  * *Classification:* Predicts a discrete category (e.g., spam vs. not spam).

### Unsupervised Learning
In unsupervised learning, the model is trained on **unlabeled data**, meaning the algorithm must find patterns, structures, or anomalies in the inputs without explicit guidance.
* **Goal:** Model the underlying structure or distribution in the data to learn more about it.
* **Common Algorithms:** K-Means Clustering, Hierarchical Clustering, Principal Component Analysis (PCA), Autoencoders.
* **Sub-types:**
  * *Clustering:* Grouping data points based on similarity.
  * *Dimensionality Reduction:* Reducing variables while preserving information.`,
    sources: [
      {
        document: 'machine_learning.pdf',
        page: 3,
        text: 'Supervised learning algorithms build a mathematical model of a set of data that contains both the inputs and the desired outputs. The data is known as training data, and consists of a set of training examples. Each training example has one or more inputs and a supervisor signal, also known as a label.'
      },
      {
        document: 'machine_learning.pdf',
        page: 5,
        text: 'Unsupervised learning algorithms take a set of data that contains only inputs, and find structure in the data, like grouping or clustering of data points. The algorithms learn from test data that has not been labeled, classified or categorized.'
      }
    ]
  },
  'what is the role of loss functions?': {
    answer: `A **loss function** (also called a cost or objective function) measures how well a machine learning model's predictions match the actual targets. It outputs a single scalar value representing the discrepancy or error.

The main roles of loss functions include:
1. **Performance Evaluation:** Quantifying the model's accuracy on training or testing data.
2. **Optimization Driver:** Providing the mathematical target that optimization algorithms (like gradient descent) seek to minimize. The gradients are computed relative to the loss.
3. **Behavior Control:** Different loss functions penalize errors differently. For instance:
   * **Mean Squared Error (MSE):** Penalizes larger errors heavily due to squaring ($L_2$ regularization effect).
   * **Mean Absolute Error (MAE):** More robust to outliers as it scales linearly with error ($L_1$ effect).
   * **Cross-Entropy Loss:** Used for probability outputs in classification, heavily penalizing confident wrong predictions.`,
    sources: [
      {
        document: 'machine_learning.pdf',
        page: 8,
        text: 'The loss function L(y, f(x)) measures the cost of predicting f(x) when the true value is y. In regression, the squared error loss L(y, y_hat) = (y - y_hat)^2 is standard. In classification, binary cross entropy loss is commonly optimized.'
      }
    ]
  },
  'summarize this document.': {
    answer: `Here is a summary of the selected document:

### Overview
This document serves as a comprehensive primer on the fundamental methods of data-driven intelligence. It covers key paradigms, mathematical foundations, optimization techniques, and evaluation criteria.

### Key Sections & Takeaways
1. **Core Concepts:** Outlines supervised, unsupervised, and reinforcement learning paradigms, explaining labels, features, and clustering algorithms.
2. **Mathematical Formulations:** Highlights linear and logistic regression models, loss functions (MSE, cross-entropy), and regularization techniques ($L_1$ and $L_2$).
3. **Optimization:** Introduces Gradient Descent, SGD, and Adam optimizers, detailing how backpropagation adjusts neural network weights.
4. **Validation & Metrics:** Details how to combat overfitting using k-fold cross-validation, precision-recall graphs, and $F_1$ scores.`,
    sources: [
      {
        document: 'machine_learning.pdf',
        page: 1,
        text: 'Introduction to Machine Learning: A rigorous mathematical treatment of supervised and unsupervised paradigms. Discusses data preprocessing, feature engineering, and standard training procedures.'
      },
      {
        document: 'machine_learning.pdf',
        page: 25,
        text: 'Conclusion: Optimization algorithms like SGD represent the backbone of model convergence. Overfitting is prevented via early stopping, weight decay, and validation checks.'
      }
    ]
  },
  'what are the key concepts?': {
    answer: `Based on the research paper, the key concepts center around **efficient retrieval systems for dense vectors in large corpora**:

* **Dense Retrievers:** Using BERT-like language models to encode queries and documents into continuous vector spaces.
* **Approximate Nearest Neighbor (ANN) Search:** Utilizing algorithms like HNSW (Hierarchical Navigable Small World) to quickly find relevant vectors without calculating cosine distances across the entire database.
* **Retrieval-Augmented Generation (RAG):** Grounding LLM responses by injecting relevant semantic passages directly into the prompt context.
* **Inverted File Indexes (IVF):** Clustering vectors to narrow down the search space prior to computing exact dot products.`,
    sources: [
      {
        document: 'research_paper.pdf',
        page: 2,
        text: 'Dense retrieval systems leverage bi-encoder architectures to represent queries and documents as dense embeddings. Similarity is measured via dot product or cosine distance. This replaces classic lexical retrieval like BM25.'
      },
      {
        document: 'research_paper.pdf',
        page: 6,
        text: 'To scale dense retrieval, we employ Approximate Nearest Neighbor (ANN) indexes. HNSW graphs build multi-layer proximity graphs, allowing query resolution in logarithmic time O(log N) compared to O(N) linear search.'
      }
    ]
  },
  'explain the main findings.': {
    answer: `The paper presents several significant findings regarding the combination of dense retrieval and large language models:

1. **Dense Retrieval Outperforms BM25 on Out-of-Domain Data:** Lexical matchers fail when synonyms are used, whereas dense encoders capture semantics, boosting Recall@10 by up to 18%.
2. **HNSW Trade-off:** HNSW graphs achieve a 98% query speedup over flat indices while maintaining 95% of original retrieval accuracy.
3. **Hallucination Mitigation:** Feeding retrieved segments into LLMs reduces factual errors (hallucinations) in text generation from 28% to less than 4% on benchmarks.`,
    sources: [
      {
        document: 'research_paper.pdf',
        page: 8,
        text: 'Experiments demonstrate that lexical search algorithms fail when users use different phrasing than the document authors. Dense vectors capture latent semantics, leading to an 18% improvement in recall on target domains.'
      },
      {
        document: 'research_paper.pdf',
        page: 12,
        text: 'Integrating dense retrievers with generation models (RAG) significantly curbs the rate of hallucinated responses. Grounding verification metrics indicate factuality rises to 96% when documents are actively injected.'
      }
    ]
  },
  'what conclusions does the author make?': {
    answer: `The authors conclude that **hybrid retrieval models** and **vector optimization** are essential for scalable AI question-answering systems. Specifically:

* Combining sparse search (BM25) and dense embeddings (bi-encoder) yields the highest accuracy and robustness.
* Large language models must be integrated with dynamic external indexing rather than storing all facts in static parameters.
* Quantization techniques (like Product Quantization) are critical to fit dense representations into GPU RAM without causing substantial accuracy losses.`,
    sources: [
      {
        document: 'research_paper.pdf',
        page: 17,
        text: 'In this work, we showed that dense vector retrieval represents a paradigm shift. However, hybrid methods that combine BM25 and vector search offer the best performance, ensuring keyword matches are not lost.'
      },
      {
        document: 'research_paper.pdf',
        page: 18,
        text: 'Future work will explore dynamic database updates without rebuilding HNSW graphs, and low-bit vector quantization to store billions of tokens in localized memory blocks.'
      }
    ]
  },
  'what are the main concepts covered?': {
    answer: `The lecture notes cover the introductory concepts of **natural language processing and tokenization**:

1. **Tokenization:** Splitting text into words, subwords (Byte-Pair Encoding), or characters.
2. **Vocabulary (V):** The dictionary of unique tokens the model understands.
3. **Out-of-Vocabulary (OOV):** Words not in the dictionary, typically replaced with an \`<UNK>\` token.
4. **N-gram Language Models:** Predicting the next word based on the previous $N-1$ words using probability distributions.`,
    sources: [
      {
        document: 'lecture_notes.pdf',
        page: 2,
        text: 'Tokenization is the first step in NLP. We map raw string inputs into a sequence of integer IDs. Modern tokenizers like WordPiece or BPE use subword merging rules to balance vocabulary size and capture morphologic variations.'
      },
      {
        document: 'lecture_notes.pdf',
        page: 4,
        text: 'An N-gram model estimates P(w_t | w_{t-1}, ..., w_{t-N+1}) by counting frequencies in a text corpus. Maximum Likelihood Estimation (MLE) computes these ratios, which are smoothed using Laplace or Kneser-Ney methods to handle zero-count scenarios.'
      }
    ]
  },
  'give a breakdown of the equations mentioned.': {
    answer: `The lecture notes outline two main equations used in language model estimation:

### 1. Bigram Probability (MLE)
Predicts the probability of a word given its direct predecessor:
$$P(w_i | w_{i-1}) = \\frac{Count(w_{i-1}, w_i)}{Count(w_{i-1})}$$

### 2. Laplace (Add-One) Smoothing
Adjusts raw MLE estimates to prevent assigning zero probability to unseen word combinations:
$$P_{Laplace}(w_i | w_{i-1}) = \\frac{Count(w_{i-1}, w_i) + 1}{Count(w_{i-1}) + V}$$
where $V$ represents the size of the vocabulary.`,
    sources: [
      {
        document: 'lecture_notes.pdf',
        page: 5,
        text: 'The MLE bigram estimate represents the joint occurrences divided by history occurrences. Laplace smoothing adds 1 to the numerator and V (vocab size) to the denominator, ensuring no probability is zero.'
      }
    ]
  },
  'what is the key takeaway?': {
    answer: `The key takeaway is that **basic language models rely entirely on probability counting**, which is severely limited by the "curse of dimensionality" (as $N$ increases, combinations grow exponentially). This limitation directly motivated the development of neural network-based continuous representations (embeddings) and modern transformers.`,
    sources: [
      {
        document: 'lecture_notes.pdf',
        page: 8,
        text: 'Sparse probability tables grow exponentially with N. Neural networks overcome this by representing words in a low-dimensional continuous space, sharing statistical strength across semantically similar terms.'
      }
    ]
  }
};
